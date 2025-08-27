import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
        <nav className="-mb-6 columns-2 sm:flex sm:justify-center sm:space-x-12" aria-label="Footer">
          {["解决方案", "产品功能", "技术支持", "联系我们", "隐私政策", "服务条款"].map((item) => (
            <div key={item} className="pb-6">
              <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-foreground">
                {item}
              </Link>
            </div>
          ))}
        </nav>
        <p className="mt-10 text-center text-sm leading-5 text-muted-foreground">
          © 2024 SecWings Pro. 专业的企业级网络安全解决方案提供商
        </p>
      </div>
    </footer>
  )
}
