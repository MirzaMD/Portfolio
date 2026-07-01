import { NextResponse } from "next/server"

const USERNAME = "mirzamd"

const QUERY = `
  query userStats($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
        reputation
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`

export async function GET() {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/${USERNAME}/`,
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username: USERNAME },
      }),
      // refresh every hour rather than every request
      next: { revalidate: 3600 },
    })

    if (!res.ok) {
      throw new Error(`LeetCode responded ${res.status}`)
    }

    const json = await res.json()
    const user = json?.data?.matchedUser

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    const counts = Object.fromEntries(
      user.submitStatsGlobal.acSubmissionNum.map(
        (d: { difficulty: string; count: number }) => [
          d.difficulty.toLowerCase(),
          d.count,
        ]
      )
    )

    return NextResponse.json({
      username: user.username,
      ranking: user.profile?.ranking ?? null,
      total: counts.all ?? 0,
      easy: counts.easy ?? 0,
      medium: counts.medium ?? 0,
      hard: counts.hard ?? 0,
    })
  } catch (err) {
    return NextResponse.json(
      { error: "Could not reach LeetCode", detail: String(err) },
      { status: 502 }
    )
  }
}
