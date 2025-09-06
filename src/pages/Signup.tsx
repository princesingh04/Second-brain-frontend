import React, { useRef } from "react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Signup() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const [loading, setLoading] = React.useState(false);

    async function signup() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        
        if (!username || !password) {
            alert("Please fill in all fields");
            return;
        }
        
        setLoading(true);
        try {
            await axios.post(BACKEND_URL + "/api/v1/signup", {
                username,
                password
            });
            alert("You have signed up successfully! Please sign in.");
            navigate("/signin");
        } catch (error) {
            alert("Username already exists. Please try a different username.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex justify-center items-center px-4">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-semibold text-gray-900 mb-2">Create Account</h1>
                    <p className="text-gray-600">Start building your learning brain</p>
                </div>
                
                <div className="space-y-4">
                    <Input reference={usernameRef} placeholder="Username" />
                    <Input reference={passwordRef} placeholder="Password" type="password" />
                </div>
                
                <div className="pt-6">
                    <Button onClick={signup} loading={loading} variant="primary" text="Sign Up" fullWidth={true} startIcon={<></>} />
                </div>
                
                <div className="text-center mt-6">
                    <p className="text-gray-600">
                        Already have an account?{" "}
                        <button 
                            onClick={() => navigate("/signin")} 
                            className="text-purple-600 hover:text-purple-700 font-medium"
                        >
                            Sign in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}