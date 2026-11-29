import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import CRTWarp from '@/components/CRTWarp';
import { ArrowRight, Mail } from 'lucide-react';

export default function LandingPage() {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/profile')
            .then((res) => res.json())
            .then((data) => setProfile(data))
            .catch((err) => console.error('Failed to load profile:', err));
    }, []);

    if (!profile) {
        return <div className="min-h-screen w-full bg-neutral-950 text-white flex items-center justify-center">Loading...</div>;
    }

    return (
        <main className="relative min-h-screen w-full overflow-hidden text-white flex flex-col justify-between px-8 py-12">
            {/* Full-screen CRT Warp Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <CRTWarp
                    color="#e8ecff"
                    backgroundColor="#120f17"
                    mask="shadow"
                    curvature={0.5}
                    persistence={0.25}
                    speed={0.6}
                    levels={5}
                    columns={96}
                    corners={0.7}
                    scanlineStrength={0.55}
                    scanlineFrequency={240}
                    maskStrength={0.55}
                    bloom={1.3}
                    rgbShift={0.004}
                    vignette={0.5}
                    className="w-full h-full"
                />
            </div>

            {/* Top Bar */}
            <header className="relative z-10 flex justify-between items-center max-w-6xl w-full mx-auto">
                <span className="font-bold text-xl tracking-tight">{profile.brandName}</span>
                <nav className="flex gap-6 text-sm text-neutral-400">
                    <a href="#projects" className="hover:text-white transition">Projects</a>
                    <a href="#about" className="hover:text-white transition">About</a>
                    <a href="#contact" className="hover:text-white transition">Contact</a>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="relative z-10 max-w-4xl w-full mx-auto my-auto py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-emerald-400 font-mono text-sm mb-4">{profile.availability}</p>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
                        {profile.headline}
                    </h1>
                    <p className="text-neutral-300 text-lg md:text-xl max-w-2xl mb-10">
                        {profile.bio}
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-neutral-200 transition"
                        >
                            View Work <ArrowRight size={18} />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-950/50 backdrop-blur-sm px-6 py-3 rounded-full font-medium hover:border-white transition"
                        >
                            Get in Touch
                        </a>
                    </div>
                </motion.div>
            </section>

            {/* Footer / Socials */}
            <footer className="relative z-10 max-w-6xl w-full mx-auto flex justify-between items-center text-neutral-400 text-sm">
                <span>© {new Date().getFullYear()} {profile.brandName}</span>
                <div className="flex gap-4">
                    <a href={profile.socials.github} target="_blank" rel="noreferrer" className="hover:text-white transition"><FaGithub size={20} /></a>
                    <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition"><FaLinkedin size={20} /></a>
                    <a href={`mailto:${profile.socials.email}`} className="hover:text-white transition"><Mail size={20} /></a>
                </div>
            </footer>
        </main>
    );
}