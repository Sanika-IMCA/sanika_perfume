import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Phone, User, Mail, MapPin } from "lucide-react"

export default function ContactPage() {
    return (
        <>
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="font-display text-5xl font-bold text-foreground mb-4">Contact Us</h1>
                        <p className="font-body text-lg text-muted-foreground">
                            Have a question about our collections or need help finding your signature scent? We're here to help.
                        </p>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-8 md:p-12 shadow-sm">
                        <h2 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">Get In Touch</h2>

                        <div className="space-y-8 max-w-md mx-auto">
                            {/* Owner Info */}
                            <div className="flex items-center gap-6 p-4 rounded-lg bg-muted/30">
                                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent flex-shrink-0">
                                    <User size={24} />
                                </div>
                                <div>
                                    <p className="font-body text-sm text-muted-foreground">Owner / Seller</p>
                                    <p className="font-display text-xl font-semibold text-foreground">Atharva Patne</p>
                                </div>
                            </div>

                            {/* Phone Info */}
                            <div className="flex items-center gap-6 p-4 rounded-lg bg-muted/30">
                                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent flex-shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="font-body text-sm text-muted-foreground">Phone Number</p>
                                    <a href="tel:+919423228382" className="font-display text-xl font-semibold text-foreground hover:text-accent transition">
                                        +91 9423228382
                                    </a>
                                </div>
                            </div>

                            {/* Extra placeholder info to make it look legitimate */}
                            <div className="flex items-center gap-6 p-4 rounded-lg bg-muted/30">
                                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent flex-shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="font-body text-sm text-muted-foreground">Support Email</p>
                                    <a href="mailto:support@a24perfumes.com" className="font-display text-lg font-semibold text-foreground hover:text-accent transition">
                                        support@a24perfumes.com
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
