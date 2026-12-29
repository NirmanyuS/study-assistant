import { FaGithub } from "react-icons/fa"

const REPOSITORY_URL = "https://github.com/NirmanyuS/study-assistant"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t py-4 px-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          Study Assistant - {currentYear}
        </p>
        <a
          href={REPOSITORY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <FaGithub className="h-5 w-5" />
        </a>
      </div>
    </footer>
  )
}
