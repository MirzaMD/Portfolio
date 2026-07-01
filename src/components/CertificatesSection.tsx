"use client"

import { motion } from "framer-motion"
import { FiExternalLink } from "react-icons/fi"

const CERTS = [
  {
    title: "Supervised Machine Learning",
    issuer: "Coursera · DeepLearning.AI",
    url: "https://coursera.org/share/4f1010633f5a2cea429a67d10bf26cab",
  },
  {
    title: "Software Engineering Role Certificate",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/1995cc807653",
  },
  {
    title: "Node.js (Intermediate)",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/9cdd573ea46d",
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/4aa608f88ec4",
  },
]

export default function CertificatesSection() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {CERTS.map((cert, i) => (
        <motion.a
          key={cert.url}
          href={cert.url}
          target="_blank"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="
            surface rounded-xl p-5
            flex items-start justify-between gap-3
            hover:border-[var(--cyan)] transition-colors
            group
          "
        >
          <div>
            <h4 className="font-medium">{cert.title}</h4>
            <p className="text-xs text-muted mt-1 font-data">
              {cert.issuer}
            </p>
          </div>
          <FiExternalLink
            className="text-muted group-hover:text-[var(--cyan)] transition-colors shrink-0 mt-1"
          />
        </motion.a>
      ))}
    </div>
  )
}
