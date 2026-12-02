"use client";

import { useMemo, useState } from "react";
import { useAction, useMutation, useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import { SOCIAL_MAX_AVATAR_BYTES } from "@/lib/gigasocial/constants";
import { uploadSocialAvatar } from "@/lib/gigasocial/mediaUpload";
import { getSessionToken } from "@/lib/auth";
import { rememberPostLoginPath } from "@/lib/auth/safePostLoginPath";
import { Button } from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/LoadingState";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";

function NominateInner() {
  const sessionToken = useMemo(() => getSessionToken(), []);
  const seasons = useQuery(api.gigaSocialAwards.listPublicSeasons, {});
  const requestedSeason = useMemo(() => typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("season")?.trim() || "", []);
  const seasonSlug = requestedSeason || seasons?.[0]?.slug;
  const season = useQuery(
    api.gigaSocialAwards.getPublicSeason,
    seasonSlug ? { slug: seasonSlug } : "skip"
  );
  const prepareAvatarUpload = useAction(api.gigaSocialStorage.prepareAvatarUpload);
  const resolveStorageUrl = useMutation(api.gigaSocialStorage.resolveStorageUrl);
  const submit = useMutation(api.gigaSocialAwards.submitNomination);
  const respond = useMutation(api.gigaSocialAwards.respondToNomination);
  const mine = useQuery(
    api.gigaSocialAwards.listMyNominations,
    sessionToken ? { sessionToken } : "skip"
  );

  const [selfApplication, setSelfApplication] = useState(true);
  const [categorySlug, setCategorySlug] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [handle, setHandle] = useState("");
  const [biography, setBiography] = useState("");
  const [portrait, setPortrait] = useState<File | null>(null);
  const [portraitConsent, setPortraitConsent] = useState(false);
  const [uploadedPortrait, setUploadedPortrait] = useState<string | undefined>();
  const [links, setLinks] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const trimmedDisplayName = displayName.trim();
  const trimmedBiography = biography.trim();
  const trimmedHandle = handle.trim().replace(/^@/, "");
  const canSubmit =
    Boolean(season?.nominationsOpen) &&
    trimmedDisplayName.length >= 2 &&
    trimmedBiography.length >= 40 &&
    (selfApplication || trimmedHandle.length > 0) &&
    (!selfApplication || !portrait || portraitConsent);

  if (seasons === undefined) return <LoadingState label="Loading seasons…" />;
  if (seasonSlug && season === undefined) {
    return <LoadingState label="Loading award season…" />;
  }
  if (!sessionToken) {
    return (
      <p className="text-sm text-muted">
        Sign in to nominate or apply.{" "}
        <a className="text-accent underline" href="/chat/login/" rel="nofollow" onClick={() => rememberPostLoginPath(`/gigasocial/awards/nominate/${seasonSlug ? `?season=${encodeURIComponent(seasonSlug)}` : ""}`)}>
          Sign in
        </a>
      </p>
    );
  }
  if (!season) {
    return (
      <p className="text-sm text-muted">
        Nominations are not open. No published award season is accepting entries right now.
      </p>
    );
  }

  const onSubmit = async () => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      let portraitUrl = selfApplication && portrait ? uploadedPortrait : undefined;
      if (selfApplication && portrait && !portraitUrl) {
        portraitUrl = await uploadSocialAvatar({ prepareAvatarUpload, resolveStorageUrl, sessionToken }, portrait);
        setUploadedPortrait(portraitUrl);
      }
      const res = await submit({
        sessionToken,
        seasonSlug: season.slug,
        categorySlug: categorySlug || season.categories[0]?.slug || "",
        selfApplication,
        nomineeDisplayName: trimmedDisplayName,
        nomineeHandle: trimmedHandle || undefined,
        biography: trimmedBiography,
        portraitUrl,
        portraitConsent: portraitUrl ? portraitConsent : undefined,
        portfolioLinks: links
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
      });
      setNotice(`Submitted — status: ${res.status}.`);
      setDisplayName("");
      setHandle("");
      setBiography("");
      setLinks("");
      setPortrait(null);
      setPortraitConsent(false);
      setUploadedPortrait(undefined);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not submit nomination.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Nominate or apply</h2>
        <p className="font-semibold">{season.title}</p>
        <p className="whitespace-pre-line text-sm">{season.votingRules?.replace(/^##\s*/gm, "")}</p>
        <p className="text-sm text-muted">
          Free to enter. Nominee consent is required before a public candidate profile is published.
          Purchasing a promotional package (when enabled) never buys votes or changes scores.
        </p>
        {!season.nominationsOpen ? (
          <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-950">
            Nominations are currently closed for {season.title}.
          </p>
        ) : null}
      </section>

      <section className="space-y-3 rounded-2xl border border-border p-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            checked={selfApplication}
            onChange={() => setSelfApplication(true)}
          />
          Apply for myself
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            checked={!selfApplication}
            onChange={() => setSelfApplication(false)}
          />
          Nominate another creator
        </label>
        <label className="block text-sm">
          <span className="font-medium">Category</span>
          <select
            className="mt-1 w-full rounded-xl border border-border px-3 py-2"
            value={categorySlug || season.categories[0]?.slug || ""}
            onChange={(e) => setCategorySlug(e.target.value)}
          >
            {season.categories.map((c) => (
              <option key={c.categoryId} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="font-medium">Display name</span>
          <input
            className="mt-1 w-full rounded-xl border border-border px-3 py-2"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            maxLength={80}
          />
          {trimmedDisplayName.length > 0 && trimmedDisplayName.length < 2 ? (
            <span className="mt-1 block text-xs text-amber-700">Use at least 2 characters.</span>
          ) : null}
        </label>
        {!selfApplication ? (
          <label className="block text-sm">
            <span className="font-medium">Nominee GigaSocial handle (required)</span>
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@handle"
            />
              {trimmedHandle.length === 0 ? (
                <span className="mt-1 block text-xs text-amber-700">
                  Handle is required when nominating someone else.
                </span>
              ) : null}
            </label>
        ) : null}
        {selfApplication && (
          <div className="space-y-2">
            <label className="block text-sm">
              <span className="font-medium">Passport-style portrait (optional)</span>
              <input key={portrait ? "selected" : "empty"} type="file" accept="image/jpeg,image/png,image/webp" disabled={busy}
                className="mt-1 block w-full rounded-xl border border-border px-3 py-2"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > SOCIAL_MAX_AVATAR_BYTES) {
                    setError("Choose a JPG, PNG or WebP image up to 2 MB.");
                    return;
                  }
                  setError(null); setPortrait(file); setUploadedPortrait(undefined); setPortraitConsent(false);
                }} />
            </label>
            <p className="text-xs text-muted">Use a clear head-and-shoulders portrait. Anyone with the image link can view the uploaded photo.</p>
            {portrait && <>
              <p className="break-all text-xs">{portrait.name} <button type="button" disabled={busy} className="text-accent underline" onClick={() => {
                setPortrait(null); setUploadedPortrait(undefined); setPortraitConsent(false);
              }}>Remove</button></p>
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={portraitConsent} disabled={busy} onChange={(event) => setPortraitConsent(event.target.checked)} />
                I agree that my portrait may be displayed on my candidate profile if approved.
              </label>
            </>}
          </div>
        )}
        <label className="block text-sm">
          <span className="font-medium">Biography</span>
          <textarea
            className="mt-1 min-h-28 w-full rounded-xl border border-border px-3 py-2"
            value={biography}
            onChange={(e) => setBiography(e.target.value)}
            maxLength={4000}
          />
          <span className="mt-1 block text-xs text-muted">
            {trimmedBiography.length}/4000 · minimum 40 characters
          </span>
        </label>
        <label className="block text-sm">
          <span className="font-medium">Portfolio links (one per line)</span>
          <textarea
            className="mt-1 min-h-20 w-full rounded-xl border border-border px-3 py-2"
            value={links}
            onChange={(e) => setLinks(e.target.value)}
          />
        </label>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {notice ? <p className="text-sm text-emerald-700">{notice}</p> : null}
        <Button
          type="button"
          disabled={busy || !canSubmit}
          onClick={() => void onSubmit()}
          className="min-h-11"
        >
          {busy ? "Submitting…" : "Submit"}
        </Button>
      </section>

      {mine && mine.some((n) => n.awaitingMyConsent) ? (
        <section className="space-y-2 rounded-2xl border border-border p-4">
          <h3 className="text-sm font-semibold">Awaiting your consent</h3>
          {mine
            .filter((n) => n.awaitingMyConsent)
            .map((n) => (
              <div
                key={n.nominationId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm"
              >
                <span>{n.displayName}</span>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() =>
                      void respond({
                        sessionToken,
                        nominationId: n.nominationId,
                        accept: true,
                      })
                    }
                  >
                    Accept
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      void respond({
                        sessionToken,
                        nominationId: n.nominationId,
                        accept: false,
                      })
                    }
                  >
                    Decline
                  </Button>
                </div>
              </div>
            ))}
        </section>
      ) : null}

      {mine?.length ? (
        <section className="space-y-2 rounded-2xl border border-border p-4">
          <h3 className="text-sm font-semibold">Your recent submissions</h3>
          <div className="space-y-2">
            {mine.slice(0, 8).map((n) => (
              <div
                key={n.nominationId}
                className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm"
              >
                <span className="truncate">
                  {n.displayName} {n.selfApplication ? "(self)" : "(nominated)"}
                </span>
                <span className="text-xs text-muted">{n.status.replaceAll("_", " ")}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function AwardsNominateClient() {
  return (
    <ConvexAppShell>
      <NominateInner />
    </ConvexAppShell>
  );
}
