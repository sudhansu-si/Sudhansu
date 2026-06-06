import React, { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [otpVerified, setOtpVerified] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [message, setMessage] = useState("");

    const sendOtp = () => {
        if (!phoneNumber) {
            setMessage("Please enter phone number");
            return;
        }

        const randomOtp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        setGeneratedOtp(randomOtp);

        setMessage(
            `OTP Generated Successfully: ${randomOtp}`
        );
    };

    const verifyOtp = () => {
        if (otp === generatedOtp) {
            setOtpVerified(true);
            setMessage("OTP Verified Successfully");
        } else {
            setMessage("Invalid OTP");
        }
    };

    const resetPassword = () => {
        if (!newPassword) {
            setMessage("Enter new password");
            return;
        }

        setMessage(
            "Password Changed Successfully"
        );

        alert(
            "Password Changed Successfully"
        );
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                minHeight: "100vh",
                backgroundColor: "#f8f9fa"
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">

                        <div className="card shadow">
                            <div className="card-body p-4">

                                <h2 className="text-center text-danger mb-4">
                                    Forgot Password
                                </h2>

                                {message && (
                                    <div className="alert alert-info">
                                        {message}
                                    </div>
                                )}

                                <div className="mb-3">
                                    <label className="form-label">
                                        Phone Number
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Phone Number"
                                        value={phoneNumber}
                                        onChange={(e) =>
                                            setPhoneNumber(
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <button
                                    className="btn btn-primary w-100 mb-3"
                                    onClick={sendOtp}
                                >
                                    Send OTP
                                </button>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Enter OTP
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter OTP"
                                        value={otp}
                                        onChange={(e) =>
                                            setOtp(
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <button
                                    className="btn btn-success w-100 mb-3"
                                    onClick={verifyOtp}
                                >
                                    Verify OTP
                                </button>

                                {otpVerified && (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                New Password
                                            </label>

                                            <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Enter New Password"
                                                value={newPassword}
                                                onChange={(e) =>
                                                    setNewPassword(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>

                                        <button
                                            className="btn btn-danger w-100"
                                            onClick={
                                                resetPassword
                                            }
                                        >
                                            Change Password
                                        </button>
                                    </>
                                )}

                                <div className="text-center mt-3">
                                    <Link to="/login">
                                        Back To Login
                                    </Link>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;