import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useGiveaway } from "@/hooks/use-giveaway";
import { Giveaway } from "@/types/giveaway";

export const useDashboardController = () => {
	const { user, userStats, userFavorites, initialized, logout, loadFavorites } =
		useAuth();
	const { giveaways, loading: giveawaysLoading } = useGiveaway();
	const router = useRouter();

	useEffect(() => {
		if (!user && initialized) {
			router.push("/login");
			return;
		}

		if (user && initialized && userFavorites.length === 0) {
			loadFavorites();
		}
	}, [user, initialized, userFavorites.length, loadFavorites, router]);

	// Derived State for Claimed Giveaways
	const claimedGiveaways = useMemo(() => {
		if (!userStats?.claimed_giveaways) return [];
		return giveaways.filter((g: Giveaway) =>
			userStats.claimed_giveaways.includes(g.id)
		);
	}, [giveaways, userStats?.claimed_giveaways]);

	// Derived State for Favorite Giveaways
	const favoriteGiveaways = useMemo(() => {
		return giveaways.filter((g: Giveaway) => userFavorites.includes(g.id));
	}, [giveaways, userFavorites]);

	return {
		user,
		userStats,
		userFavorites,
		logout,
		claimedGiveaways,
		favoriteGiveaways,
		loading: giveawaysLoading,
	};
};
