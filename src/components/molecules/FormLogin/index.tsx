'use client';

import { useEffect, useState } from 'react';

import { Button, Form, Input } from 'antd';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

import MessageError from '@/components/atoms/MessageError';

type ValidateMessage = {
  [key: string]: string;
};

export const FormLogin: React.FC = () => {
  const [form] = Form.useForm();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const validateMessage: ValidateMessage = {
    username: 'ユーザー名が違います',
    password: 'パスワードが違います',
  };

  // eslint-disable-next-line
  const handleSubmit = async () => {
    try {
      setIsLoading(true);

      await form.validateFields();

      // eslint-disable-next-line
      const res: any = await signIn('credentials', {
        emailOrUsername: username,
        password,
        redirect: false,
      });

      if (res.error) {
        setIsError(true);
        const fieldErrors = [
          {
            name: ['username'],
            errors: [validateMessage['username']],
          },
          {
            name: ['password'],
            errors: [validateMessage['password']],
          },
        ];

        form.setFields(fieldErrors);
        return;
      }

      router.replace('/dashboard');
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsError(false);
  }, [password, username]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="p-5 rounded-lg w-[400px] mobile:w-full bg-[#F1F1F1]">
        <Form
          form={form}
          className="flex flex-col gap-10 py-16 px-6 bg-[#F8F8F8]"
          autoComplete="off"
          onFinish={handleSubmit}
        >
          <div className="flex items-center justify-center">
            {isError && <MessageError message="ユーザー名またはパスワードが違います" />}
          </div>

          <Form.Item
            hasFeedback
            name="username"
            validateTrigger="onChange"
            rules={[{ required: true, message: 'ユーザー名は必須です' }]}
          >
            <Input
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              className="h-10 input-login"
              placeholder="ユーザー名"
            />
          </Form.Item>

          <Form.Item
            hasFeedback
            name="password"
            validateTrigger="onChange"
            rules={[{ required: true, message: 'パスワードは必須です' }]}
          >
            <Input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              className="h-10 input-login"
              placeholder="パスワード"
            />
          </Form.Item>
          <Button
            htmlType="submit"
            className="bg-primary text-white text-base font-bold cursor-pointer px-6 py-2 mb-10 h-10 hover:!border-[2px] hover:!bg-primary hover:!text-white !border-primary transition-transform duration-300 hover:scale-110 "
            loading={isLoading}
          >
            ログイン
          </Button>
        </Form>
      </div>
    </div>
  );
};
