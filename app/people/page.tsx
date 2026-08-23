"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, UserCheck, Inbox, Send, RefreshCw, AlertCircle } from "lucide-react";
import SearchBar from "@/components/people/SearchBar";
import FriendTabs from "@/components/people/FriendTabs";
import UserCard from "@/components/people/UserCard";
import FriendRequestCard from "@/components/people/FriendRequestCard";
import EmptyState from "@/components/people/EmptyState";
import FriendCard from "@/components/people/FriendCard";
import FriendRequestSendCard from "@/components/people/FriendRequestSendCard";
import { IUser } from "@/types/user";

type UserStatus = "friend" | "received" | "pending" | "none";

interface FriendRequest {
  requestId: string;
  user: {
    id: string;
    username: string;
    avatar?: string;
    bio?: string;
  };
}

export default function PeoplePage() {
  const [tab, setTab] = useState("users");
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<IUser[] | null>(null);
  const [friends, setFriends] = useState<IUser[]>([]);
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [requestsSent, setRequestsSent] = useState<FriendRequest[]>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getUserStatus = useCallback(
    (userId: string): UserStatus => {
      if (friends.some((friend) => friend.id === userId)) return "friend";
      if (requests.some((request) => request.user.id === userId)) return "received";
      if (requestsSent.some((request) => request.user.id === userId)) return "pending";
      return "none";
    },
    [friends, requests, requestsSent]
  );

  const refreshData = async (isManualRefresh = false) => {
    if (isManualRefresh) setIsRefreshing(true);
    setError(null);

    try {
      const [resUsers, resFriends, resRequests, resSent] = await Promise.all([
        fetch("/api/allusers"),
        fetch("/api/friends"),
        fetch("/api/friendReq/getall"),
        fetch("/api/friendReq/getallsented"),
      ]);

      if (!resUsers.ok || !resFriends.ok || !resRequests.ok || !resSent.ok) {
        throw new Error("Failed to sync some user data.");
      }

      const [dataUsers, dataFriends, dataRequests, dataSent] = await Promise.all([
        resUsers.json(),
        resFriends.json(),
        resRequests.json(),
        resSent.json(),
      ]);

      setUsers(dataUsers?.users || []);
      setFriends(dataFriends?.friends || []);
      setRequests(dataRequests?.requests || []);
      setRequestsSent(dataSent?.requests || []);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!users) return [];
    const term = search.toLowerCase().trim();
    if (!term) return users;
    return users.filter((user) => user.username?.toLowerCase().includes(term));
  }, [users, search]);

  const filteredFriends = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return friends;
    return friends.filter((friend) => friend.username?.toLowerCase().includes(term));
  }, [friends, search]);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-teal-500/30 selection:text-teal-200">
      {/* Glow Effect */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-gradient-to-b from-teal-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        
        {/* Header Area */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800/60 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              Community
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Discover people, manage friend networks, and respond to incoming requests.
            </p>
          </div>

          <button
            onClick={() => refreshData(true)}
            disabled={isRefreshing || isLoading}
            className="self-start sm:self-center inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-teal-400" : ""}`} />
            <span>Sync</span>
          </button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile label="Total Users" count={users?.length ?? 0} icon={Users} color="text-indigo-400" />
          <StatTile label="Friends" count={friends.length} icon={UserCheck} color="text-teal-400" />
          <StatTile label="Requests" count={requests.length} icon={Inbox} color="text-amber-400" />
          <StatTile label="Sent" count={requestsSent.length} icon={Send} color="text-sky-400" />
        </div>

        {/* Controls Container */}
        <div className="space-y-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-3 backdrop-blur-xl">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by username..."
          />
          <FriendTabs value={tab} onValueChange={setTab} />
        </div>

        {/* Error Banner */}
        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Dynamic Content Panel */}
        <div className="min-h-[350px] rounded-2xl border border-zinc-800/80 bg-zinc-900/20 p-4 backdrop-blur-xl sm:p-6">
          {isLoading ? (
            <SkeletonList />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="space-y-3"
              >
                {/* USERS TAB */}
                {tab === "users" && (
                  filteredUsers.length === 0 ? (
                    <EmptyState
                      title="No Users Found"
                      description={search ? `No profiles match "${search}".` : "No registered users found."}
                    />
                  ) : (
                    filteredUsers.map((user: any) => {
                      const sentRequest = requestsSent.find(
                        (req) => req.user.id === user.id
                      );
                      return (
                        <UserCard
                          key={user.id}
                          id={user.id}
                          username={user.username}
                          avatar={user.avatar}
                          bio={user.bio}
                          isOnline={user.isOnline}
                          status={getUserStatus(user.id)}
                          requestId={sentRequest?.requestId}
                          onSuccess={refreshData}
                        />
                      );
                    })
                  )
                )}

                {/* FRIENDS TAB */}
                {tab === "friends" && (
                  filteredFriends.length === 0 ? (
                    <EmptyState
                      title="No Friends Found"
                      description={search ? "No friends match your search query." : "You haven't connected with anyone yet."}
                    />
                  ) : (
                    filteredFriends.map((friend: any) => (
                      <FriendCard
                        key={friend.id}
                        id={friend.id}
                        username={friend.username}
                        avatar={friend.avatar}
                        bio={friend.bio}
                        isOnline={friend.isOnline}
                        onSuccess={refreshData}
                      />
                    ))
                  )
                )}

                {/* INCOMING REQUESTS TAB */}
                {tab === "requests" && (
                  requests.length === 0 ? (
                    <EmptyState
                      title="Inbox Clear"
                      description="You don't have any pending incoming friend requests."
                    />
                  ) : (
                    requests.map((request) => (
                      <FriendRequestCard
                        key={request.requestId}
                        id={request.requestId}
                        username={request.user.username}
                        avatar={request.user.avatar}
                        onSuccess={refreshData}
                      />
                    ))
                  )
                )}

                {/* SENT REQUESTS TAB */}
                {tab === "sent" && (
                  requestsSent.length === 0 ? (
                    <EmptyState
                      title="No Sent Requests"
                      description="You haven't dispatched any pending friend invitations."
                    />
                  ) : (
                    requestsSent.map((request) => (
                      <FriendRequestSendCard
                        key={request.requestId}
                        id={request.requestId}
                        username={request.user.username}
                        avatar={request.user.avatar}
                        bio={request.user.bio}
                        onSuccess={refreshData}
                      />
                    ))
                  )
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}

// Sub-component: Stat Tile
function StatTile({
  label,
  count,
  icon: Icon,
  color,
}: {
  label: string;
  count: number;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-3.5 backdrop-blur-md">
      <div>
        <p className="text-xs font-medium text-zinc-400">{label}</p>
        <p className="text-lg font-bold text-white">{count}</p>
      </div>
      <div className={`rounded-lg bg-zinc-800/60 p-2.5 ${color}`}>
        <Icon className="h-4 w-4" />
      </div>
    </div>
  );
}

// Sub-component: Skeleton Loader
function SkeletonList() {
  return (
    <div className="space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex h-20 w-full animate-pulse items-center justify-between rounded-xl border border-zinc-800/50 bg-zinc-800/20 px-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-zinc-800" />
            <div className="space-y-2">
              <div className="h-4 w-28 rounded bg-zinc-800" />
              <div className="h-3 w-40 rounded bg-zinc-800/60" />
            </div>
          </div>
          <div className="h-8 w-20 rounded-lg bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}