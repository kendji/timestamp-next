import clsx from 'clsx';

import { EStatusHandle } from '@/utils/enum';

interface NotificationProps {
  message: string;
  status: string;
}

const NotificationTable: React.FC<NotificationProps> = ({ message, status }) => {
  const classMessage = clsx(
    'absolute bottom-0 h-10 w-[300px] px-4 py-1 flex items-center gap-[10px] rounded notification-slide z-[999]',
    {
      'bg-success': status === EStatusHandle.SUCCESS,
      'bg-error': status === EStatusHandle.ERROR,
    },
  );
  return (
    <>
      {message && (
        <div className={classMessage}>
          {status === EStatusHandle.SUCCESS ? (
            <img src="/images/notification-success.svg" alt="" className="cursor-pointer" />
          ) : (
            <img src="/images/notification-error.svg" alt="" className="cursor-pointer" />
          )}
          <p className="text-base text-white font-bold">{message}</p>
        </div>
      )}
    </>
  );
};

export default NotificationTable;
