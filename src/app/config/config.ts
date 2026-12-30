const normalizePublicUrl = (value?: string) => {
  const normalized = value?.trim().replace(/\/+$/, "");
  return normalized || undefined;
};

const config = {
  publicBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
  publicPollsBaseUrl: normalizePublicUrl(
    process.env.NEXT_PUBLIC_POLLS_BASE_URL
  ),
  inviteUrl: process.env.INVITE_URL,
  postOfficeInviteUrl: process.env.POST_OFFICE_INVITE_URL,
} as const;

export default config;
