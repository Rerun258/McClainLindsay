import "./styles.css";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10">
      <div className="wrap py-10">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Get in touch</h2>
        
        <p className="mt-4 flex flex-col gap-4 text-lg sm:flex-row sm:items-center sm:gap-8">
          <a className="rounded-full border border-white/20 px-4 py-2 text-lg font-medium text-white hover:border-white/60" href="mailto:mj.lindsay@live.com">
            mj.lindsay@live.com
          </a>
          
          <a className="rounded-full border border-white/20 px-4 py-2 text-lg font-medium text-white hover:border-white/60" href="tel:+13607464182">
            (360) 746-4182
          </a>
          
        </p>
      </div>
    </footer>
  );
}