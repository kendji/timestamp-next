import { Input, Row, Col } from 'antd';

const InputDate = () => {
  return (
    <Row align="middle" className="bg-white border border-solid border-gray-border-el rounded">
      <Col>
        <Input
          className="custom-input-date"
          placeholder="--"
          style={{ width: '70px', textAlign: 'center', border: 'none', height: '32px' }}
          maxLength={2}
          suffix="日"
        />
      </Col>

      <Col>
        <Input
          className="custom-input-date"
          placeholder="--"
          style={{ width: '30px', textAlign: 'center', border: 'none', height: '32px' }}
          maxLength={2}
        />
      </Col>
      <Col>
        <span className="font-bold">:</span>
      </Col>
      <Col>
        <Input
          className="custom-input-date"
          placeholder="--"
          style={{ width: '30px', textAlign: 'center', border: 'none', height: '32px' }}
          maxLength={2}
        />
      </Col>
    </Row>
  );
};

export default InputDate;
