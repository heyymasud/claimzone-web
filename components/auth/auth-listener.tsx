"use client";

import type React from "react";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ToastAction, type ToastActionElement } from "@/components/ui/toast";
import { createClient } from "@/lib/supabase/client";

export default function AuthListener() {
	const searchParams = useSearchParams();
	const router = useRouter();
	const { toast } = useToast();

	useEffect(() => {
		// Handle Hash Fragment (Success)
		const handleHashChange = async () => {
			const hash = window.location.hash;
			if (hash && hash.includes("access_token") && hash.includes("type=signup")) {
				// Parse hash parameters
				const params = new URLSearchParams(hash.substring(1)); // remove #
				const type = params.get("type");
				const accessToken = params.get("access_token");
				const refreshToken = params.get("refresh_token");

				if (type === "signup" && accessToken && refreshToken) {
					const supabase = createClient();
					const { error } = await supabase.auth.setSession({
						access_token: accessToken,
						refresh_token: refreshToken,
					});

					if (!error) {
						toast({
							title: "Email Verified Successfully!",
							description: "Your account has been confirmed. You are now logged in.",
							duration: 5000,
							className: "bg-green-500/10 border-green-500/50 text-green-500",
						});

						// Optional: Clean URL
						router.replace("/");
					} else {
						toast({
							title: "Verification Failed",
							description: "Could not verify your session. Please login manually.",
							variant: "destructive",
						});
					}
				}
			}
		};

		// Check hash on mount
		handleHashChange();

		// Handle Query Parameters (Error)
		const error = searchParams.get("error");
		const error_code = searchParams.get("error_code");
		const error_description = searchParams.get("error_description");

		if (error) {
			let title = "Authentication Error";
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			let description =
				error_description || "An error occurred during authentication.";
			let action: ToastActionElement | undefined;
			let redirectUrl = "/";

			if (error_code === "otp_expired") {
				title = "Link Expired";
				description =
					"The verification link has expired. Please request a new one.";
				redirectUrl = "/register/confirm-email";
				action = (
					<ToastAction
						altText="Resend Email"
						onClick={() => router.push("/register/confirm-email")}
					>
						Resend Email
					</ToastAction>
				);
			}

			toast({
				title,
				description,
				variant: "destructive",
				duration: 7000,
				action,
			});

			// Clean URL so the error doesn't persist on refresh
			router.replace(redirectUrl);
		}

		// Listen for hash changes (in case of client-side navigation updates)
		window.addEventListener("hashchange", handleHashChange);
		return () => window.removeEventListener("hashchange", handleHashChange);
	}, [searchParams, toast, router]);

	return null; // This component does not render anything
}
