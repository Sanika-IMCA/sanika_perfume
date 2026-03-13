export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-display text-lg font-bold mb-4">Lumière</h3>
            <p className="font-body text-sm opacity-80">Luxury fragrances for the discerning individual.</p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <a href="#" className="hover:opacity-80">
                  Collections
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80">
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <a href="#" className="hover:opacity-80">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <a href="#" className="hover:opacity-80">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm font-body">
          <p>&copy; 2025 Lumière Fragrances. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
