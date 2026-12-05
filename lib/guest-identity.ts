import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"

export const GUEST_COOKIE = "comi_guest_identity"

function getGuestSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is missing.")
  }

  return new TextEncoder().encode(
    `${secret}:comi-guest-identity-v1`
  )
}

export async function getGuestIdentity() {
  const cookieStore = await cookies()
  const existingToken = cookieStore.get(GUEST_COOKIE)?.value

  if (existingToken) {
    try {
      const { payload } = await jwtVerify(
        existingToken,
        getGuestSecret(),
        {
          issuer: "comi",
          audience: "comi-guests",
        }
      )

      if (typeof payload.sub === "string") {
        return {
          visitorId: payload.sub,
          token: null as string | null,
        }
      }
    } catch {
      // An invalid or expired guest token gets replaced.
    }
  }

  const visitorId = crypto.randomUUID()

  const token = await new SignJWT({ scope: "guest" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(visitorId)
    .setIssuer("comi")
    .setAudience("comi-guests")
    .setIssuedAt()
    .setExpirationTime("365d")
    .sign(getGuestSecret())

  return { visitorId, token }
}

export function setGuestCookie(
  response: Response,
  token: string | null
) {
  if (!token) return

  const headers = new Headers(response.headers)
  const secure = process.env.NODE_ENV === "production"
    ? "; Secure"
    : ""

  headers.append(
    "Set-Cookie",
    `${GUEST_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000${secure}`
  )

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}
