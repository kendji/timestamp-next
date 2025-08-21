"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Modal } from "antd";
import { signOut } from "next-auth/react";

import AddProject from "@/components/organisms/AddProject";
import { useAppContext } from "../context/appContext";

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const router = useRouter();
  const { isLoggedIn } = useAppContext();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const data = Array.from({ length: 10 }, (_, index) => ({
    key: `${index + 1}`,
    field1: `製品${String.fromCharCode(65 + (index % 26))}`,
    field2: `A-${String(index + 1).padStart(9, "0")}`,
    field3: `A工程`,
    field4: "2024/12/12",
    field5: "2024/12/12",
    field6: 15,
    field7: 15,
  }));

  const modalStyles = {
    content: {
      padding: 0,
    },
  };

  const handleLogout = async () => {
    await signOut({
      redirect: true, // Redirect to the homepage after logout
      callbackUrl: "/login", // URL to redirect to after logout
    });
  };

  return (
    <>
      <button className="btn-default" onClick={showModal}>
        Add Project
      </button>

      <button className="btn-default" onClick={() => handleLogout()}>
        Logout
      </button>

      <Modal
        className="!w-full"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        closable={false}
        footer={null}
        styles={modalStyles}
      >
        <AddProject dataSource={data} onCancel={handleCancel} />
      </Modal>
    </>
  );
};

export default Page;
