import { useEffect, useCallback } from "react";
import { useGiveaway } from "@/hooks/use-giveaway";

export const useLandingController = () => {
	const {
		giveaways,
		totalWorth,
		filteredGiveaways,
		paginatedGiveaways,
		totalPages,
		startIndex,
		endIndex,
		selectedPlatform,
		setSelectedPlatform,
		selectedType,
		setSelectedType,
		sortBy,
		setSortBy,
		currentPage,
		setCurrentPage,
		loading,
		fetchGiveaways,
		refreshGiveaways,
	} = useGiveaway();

	useEffect(() => {
		fetchGiveaways();
		const interval = setInterval(() => refreshGiveaways(), 10 * 60 * 1000);
		return () => clearInterval(interval);
	}, [fetchGiveaways, refreshGiveaways]);

	const carouselGiveaways = giveaways.slice(0, 8);

	const handleClearFilters = useCallback(() => {
		setSelectedPlatform("");
		setSelectedType("");
		setSortBy("newest");
	}, [setSelectedPlatform, setSelectedType, setSortBy]);

	return {
		loading,
		giveaways,
		carouselGiveaways,
		totalWorth,
		filteredGiveaways,
		paginatedGiveaways,
		totalPages,
		startIndex,
		endIndex,
		currentPage,
		setCurrentPage,
		refreshGiveaways,
		// Filter Props
		selectedPlatform,
		setSelectedPlatform,
		selectedType,
		setSelectedType,
		sortBy,
		setSortBy,
		handleClearFilters,
	};
};
