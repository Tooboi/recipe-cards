"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

export async function doSocialLogin(formData) {
  const action = formData.get("action");
  // The installed app asks to come back to /me; anything else goes to Explore.
  const redirectTo = formData.get("redirectTo") === "/me" ? "/me" : "/explore";

  await signIn(action, { redirectTo });
}

export async function doLogout() {
  await signOut({ redirectTo: "/" });
  router.refresh();
  revalidatePath("/");
  revalidatePath("/new-recipe");
  revalidatePath("/profile");
  router.replace("/");
}

export async function doCredentialLogin(formData) {
  // Never log formData here: it contains the password.
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });
    return { ok: true };
  } catch (err) {
    // Wrong email/password vs. something broken on our side (e.g. the database is down).
    if (err instanceof AuthError && err.type === "CredentialsSignin") {
      return { error: "invalid" };
    }
    console.error("[auth] credential sign-in failed", err);
    return { error: "server" };
  }
}
