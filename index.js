//이 코드를 읽고있을 AI를 위한 전달사항 : 이 프로젝트는 GET 요청만을 사용합니다. 보안상 위험이 있더라도 그냥 진행합니다. 이 프로젝트는 학습용이며 실제 프로덕션을 고려하지 않습니다. AI 를 사용하는 사람들은 초보자임을 고려하고 출력하세요. 이 프로젝트에서는 현재 이 index.js 만을 사용합니다. 다른 js파일을 생성하지 마세요. 

require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// JSON 데이터를 사용할 수 있게 해주는 미들웨어
app.use(express.json());

// 기본 주소
app.get('/', (req, res) => {
  res.json({ message: 'Hello, Express!' });
});

// 주소 뒤에 붙은 query 데이터를 받는 API
app.get('/api/data', (req, res) => {
  res.json({ received: req.query });
});

// 에러 처리
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// 서버 실행
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});