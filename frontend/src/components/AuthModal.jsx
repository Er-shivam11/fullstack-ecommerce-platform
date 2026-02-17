import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const AuthModal = ({ show, handleClose }) => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);

  const handleSendOtp = () => {
    if (mobile.length === 10) {
      setIsOtpSent(true);
      // Simulate OTP sending logic here
      alert("OTP sent to " + mobile);
    } else {
      alert("Enter a valid mobile number");
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      localStorage.setItem("accessToken", "fake-token");
      handleClose();
    } else {
      alert("Enter a valid OTP");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>{isOtpSent ? "Enter OTP" : "Login / Signup"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {!isOtpSent ? (
            <Form.Group className="mb-3">
              <Form.Label>Mobile Number</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                maxLength={10}
              />
              <Button className="mt-2 w-100" onClick={handleSendOtp}>
                Send OTP
              </Button>
            </Form.Group>
          ) : (
            <Form.Group className="mb-3">
              <Form.Label>OTP</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
              />
              <Button className="mt-2 w-100" onClick={handleVerifyOtp}>
                Verify OTP
              </Button>
            </Form.Group>
          )}
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AuthModal;
