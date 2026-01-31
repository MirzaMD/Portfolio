"use client"

import Link from "next/link"

function slugify(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-")
}

export function Card({ src, site }: { src: string; site: string }) {
  const slug = slugify(site)

  return (
    <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-md">
      <Link href={`/second/projects/${slug}`}>
        <img
          src={src}
          alt={`${site} cover`}
          className="w-full h-full object-cover rounded-md"
          style={{ boxShadow: "5px 5px 5px white" }}
        />
      </Link>
    </div>
  )
}
