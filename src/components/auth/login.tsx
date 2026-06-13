import { motion } from "framer-motion";
import { FiMail, FiLock } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Login() {
    return (
        <section className="min-h-screen flex items-center justify-center bg-white px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white border border-gray-100 rounded-3xl shadow-xl p-8"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-main">
                        Welcome Back
                    </h1>
                    <p className="text-main/70 mt-2">
                        Login to your account
                    </p>
                </div>

                <form className="space-y-5">
                    <div className="relative">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none"
                        />
                    </div>

                    <div className="relative">
                        <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand" />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 rounded-xl font-semibold bg-nav text-main shadow-md hover:opacity-90 transition"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center mt-6 text-main/70">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-brand font-semibold">
                        Register
                    </Link>
                </p>
            </motion.div>
        </section>
    );
}