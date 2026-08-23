export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>Kochmon — каталог недвижимости Кыргызстана</span>
        <span className="footer__muted">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
