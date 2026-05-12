import { Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
         
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <span className="font-semibold text-lg">FloraVision.</span>
            </a>
            <p className="mt-4 text-xs text-muted-foreground italic max-w-xs">
              "From lush indoor greens to vibrant outdoor blooms, our plants are crafted
              to thrive and elevate your living environment."
            </p>
          </div>

        
          <div>
            <h4 className="font-medium mb-4">Quick Link's</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground underline-offset-4 hover:underline">Home</a></li>
              <li><a href="#" className="hover:text-foreground underline-offset-4 hover:underline">Type's Of plant's</a></li>
              <li><a href="#" className="hover:text-foreground underline-offset-4 hover:underline">Contact</a></li>
              <li><a href="#" className="hover:text-foreground underline-offset-4 hover:underline">Privacy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">For Every Update.</h4>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center border border-border rounded-md overflow-hidden"
            >
              <input
                type="email"
                required
                placeholder="Enter Email"
                className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground text-xs px-4 py-2 hover:bg-primary/90"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-muted-foreground">
            <a href="#" aria-label="Facebook" className="hover:text-foreground"><Facebook size={16} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-foreground"><Twitter size={16} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-foreground"><Linkedin size={16} /></a>
          </div>
          <p className="text-xs text-muted-foreground">
            FloraVision © all right reserve
          </p>
        </div>
      </div>
    </footer>
  );
}
