import React from 'react'
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-600 text-gray-200 py-6 mt-10">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
                <div className="mb-4 md:mb-0">
                    <span className="font-bold text-lg">TECHtribe</span>
                    <span className="ml-2 text-sm text-gray-400">© {new Date().getFullYear()} All rights reserved.</span>
                </div>
                <div className="flex space-x-4">
                    <Link to="/about" className="hover:text-white transition">About</Link>
                    <Link to="/contact" className="hover:text-white transition">Contact</Link>
                    <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer