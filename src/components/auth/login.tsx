import { motion } from "framer-motion";
import { FiMail, FiLock } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useLottie } from "lottie-react";
import authAnim from "../../lottie/loginregister.json";

export default function Login() {
    const options = {
        animationData: authAnim,
        loop: true,
        autoplay: true,
    };
    const { View } = useLottie(options);

    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-50 px-6 pt-32 pb-16">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-5xl bg-white border border-gray-100 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row"
            >
                {/* ANIMATION SIDE */}
                <div className="w-full md:w-1/2 bg-brand/5 p-8 flex items-center justify-center hidden md:flex">
                    <div className="w-full max-w-md scale-110">
                        {View}
                    </div>
                </div>

                {/* FORM SIDE */}
                <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                    <div className="mb-8">
                        <h1 className=" text-4xl font-bold text-brand">Shomobai shomiti</h1>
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
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand/50 focus:ring-4 focus:ring-brand/5 transition"
                            />
                        </div>

                        <div>
                            <div className="relative">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand" />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand/50 focus:ring-4 focus:ring-brand/5 transition"
                                />
                            </div>
                            <div className="flex justify-end mt-2">
                                <a href="#" className="text-sm text-main/60 hover:text-brand font-medium transition-colors">
                                    Forgot Password?
                                </a>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 rounded-xl font-semibold bg-nav text-main shadow-md hover:bg-brand hover:text-white transition-all duration-300"
                        >
                            Login
                        </button>
                    </form>

                    <p className="text-center mt-6 text-main/70">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-brand font-semibold hover:underline">
                            Register
                        </Link>
                    </p>
                </div>
            </motion.div>
        </section>
    );
}