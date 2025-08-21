interface MessageErrorProps {
  message: string;
}

const MessageError: React.FC<MessageErrorProps> = ({ message }) => {
  return <p className="text-sm font-bold text-dark-red">{message}</p>;
};

export default MessageError;
