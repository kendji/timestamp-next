import { Modal } from 'antd';

import { EModalType } from '@/utils/enum';

interface ConfirmModalProps {
  isModalOpen: boolean;
  type: string;
  handleOk: () => void;
  handleCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ isModalOpen, type, handleOk, handleCancel }) => {
  const getChildren = (modalType: string) => {
    if (modalType === EModalType.SAVE)
      return (
        <>
          <p>入力内容が保存されていませんが、 </p>
          <p>遷移してもよろしいですか？</p>
          <p>保存されていない内容は破棄されます。</p>
          <p>この操作は元に戻せません。</p>
        </>
      );

    if (modalType === EModalType.DELETE)
      return (
        <>
          <p>削除してもよろしいですか？</p>
          <p>この操作は元に戻せません。</p>
        </>
      );

    return <></>;
  };
  return (
    <Modal
      title={undefined}
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      closable={false}
      centered
      footer={null}
      width={400}
      wrapClassName="border border-black"
      className="border border-orange-modal border-solid rounded-[10px] shadow-base"
      mask={false}
    >
      <div className="flex flex-col items-center gap-[10px] p-5">
        <div className="flex gap-2 w-full">
          <div className="flex-shrink-0">
            <img src="/images/quest-modal.svg" alt="" />
          </div>
          <div className="flex-grow font-bold text-base">{getChildren(type)}</div>
        </div>

        <div className="flex gap-[10px] justify-end w-full">
          <button className="btn-gray" onClick={handleCancel}>
            キャンセル
          </button>
          <button className="btn-default border border-primary" onClick={handleOk}>
            OK
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
