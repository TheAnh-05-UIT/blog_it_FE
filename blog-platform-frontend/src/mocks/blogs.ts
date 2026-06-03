import { Blog } from '../types/blog';
import { mockCategories } from './categories';
import { mockTags } from './tags';
import { mockUsers } from './users';

export const mockBlogs: Blog[] = [
  {
    id: 'TB-94821',
    title: 'Tối ưu hiệu năng React App với useMemo và useCallback',
    slug: 'toi-uu-hieu-nang-react-app-voi-usememo-va-usecallback',
    summary: 'Khi nào nên dùng và khi nào không nên dùng? Phân tích chuyên sâu về cách React hoạt động dưới "nắp capo". Hướng dẫn chi tiết cách tránh re-render không cần thiết và cải thiện tốc độ ứng dụng React.',
    content: `
## Giới thiệu về re-render trong React

React được thiết kế để tự động cập nhật giao diện người dùng khi trạng thái (state) thay đổi. Tuy nhiên, trong các ứng dụng lớn, các lượt render không cần thiết có thể dẫn đến suy giảm hiệu năng nghiêm trọng. Đó là lúc \`useMemo\` và \`useCallback\` phát huy tác dụng.

### useMemo hoạt động thế nào?

\`useMemo\` được dùng để ghi nhớ (memoize) kết quả của một phép tính toán đắt đỏ. Nó nhận vào một hàm tính toán và một mảng dependencies. Hàm này sẽ chỉ chạy lại khi một trong các dependencies thay đổi.

\`\`\`javascript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
\`\`\`

### useCallback hoạt động thế nào?

Trong khi \`useMemo\` lưu trữ kết quả của một hàm, \`useCallback\` lại lưu trữ chính định nghĩa của hàm đó giữa các lần render. Điều này đặc biệt hữu ích khi truyền hàm callback cho các component con đã được tối ưu hóa bằng \`React.memo\`.

\`\`\`javascript
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
\`\`\`

## Khi nào nên tránh dùng useMemo và useCallback?

Nhiều lập trình viên lạm dụng các hook này cho mọi hàm và biến số. Điều này thực tế có thể làm giảm hiệu năng ứng dụng do chi phí overhead của việc so sánh dependencies.

1. **Tính toán đơn giản**: Phép cộng, lọc mảng nhỏ không cần thiết dùng \`useMemo\`.
2. **Component con không được memo**: Truyền callback cho component con thông thường không mang lại lợi ích.
    `,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    category: mockCategories[0], // Frontend
    tags: [mockTags[0], mockTags[1]], // react, performance
    author: mockUsers[1], // Nguyễn Long
    status: 'published',
    views: 12482,
    likes: 240,
    commentsCount: 12,
    createdAt: '2024-05-12 14:30',
    publishedAt: '2024-05-12 14:30',
    seoTitle: 'Tối ưu hiệu năng React App với useMemo và useCallback | TechBlog',
    seoDescription: 'Hướng dẫn chuyên sâu cách tối ưu hiệu năng React App bằng useMemo và useCallback. Tránh re-render không cần thiết.'
  },
  {
    id: 'TB-94819',
    title: 'Triển khai CI/CD Pipeline tự động với GitHub Actions và Docker',
    slug: 'trien-khai-cicd-pipeline-tu-dong-voi-github-actions-va-docker',
    summary: 'Làm chủ quy trình tự động hóa kiểm thử và triển khai ứng dụng của bạn lên server chỉ trong vài phút. Hướng dẫn chi tiết từ A-Z cách viết workflow yaml cấu hình container hóa.',
    content: `
## Tự động hóa với CI/CD

CI/CD (Continuous Integration/Continuous Deployment) là xương sống của phát triển phần mềm hiện đại. Nó giúp tự động hóa toàn bộ quy trình tích hợp và kiểm thử code mỗi khi có commit mới.

### Bước 1: Khởi tạo Dockerfile

Để build ứng dụng thành Docker container, chúng ta cần một file cấu hình \`Dockerfile\`.

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

### Bước 2: Viết workflow file cho GitHub Actions

Tạo thư mục \`.github/workflows/main.yml\` để khai báo các bước tự động chạy.

\`\`\`yaml
name: CI/CD Pipeline
on:
  push:
    branches: [ main ]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker Image
        run: docker build -t techblog-app .
\`\`\`
    `,
    thumbnail: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800',
    category: mockCategories[2], // DevOps
    tags: [mockTags[5], mockTags[6]], // docker, kubernetes
    author: mockUsers[0], // Nguyễn Minh Quân
    status: 'published',
    views: 8210,
    likes: 185,
    commentsCount: 5,
    createdAt: '2024-05-10 16:45',
    publishedAt: '2024-05-10 16:45',
    seoTitle: 'Triển khai CI/CD Pipeline với GitHub Actions và Docker',
    seoDescription: 'Hướng dẫn từng bước cấu hình CI/CD tự động bằng GitHub Actions và deploy Docker container.'
  },
  {
    id: 'TB-94815',
    title: 'Xây dựng RESTful API chuẩn REST với Node.js và Express',
    slug: 'xay-dung-restful-api-chuan-rest-voi-nodejs-va-express',
    summary: 'Tìm hiểu cách thiết kế hệ thống API mạnh mẽ, bảo mật và dễ dàng mở rộng cho các ứng dụng thực tế. Quy chuẩn REST API và cấu trúc thư mục tối ưu.',
    content: `
## Quy chuẩn thiết kế RESTful API

REST (Representational State Transfer) là kiến trúc phổ biến nhất hiện nay cho việc trao đổi dữ liệu giữa client và server. Một REST API tốt cần tuân thủ các quy tắc sau:

1. **Sử dụng HTTP Methods đúng mục đích**: \`GET\` (Read), \`POST\` (Create), \`PUT/PATCH\` (Update), \`DELETE\` (Delete).
2. **Resource-oriented URLs**: Sử dụng danh từ ở dạng số nhiều cho các endpoint (Ví dụ: \`/api/v1/posts\` thay vì \`/api/get-all-posts\`).
3. **Mã trạng thái HTTP (Status Codes)**: Trả về các mã lỗi chính xác như \`200 OK\`, \`201 Created\`, \`400 Bad Request\`, \`401 Unauthorized\`, \`404 Not Found\`, \`500 Internal Server Error\`.
    `,
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800',
    category: mockCategories[1], // Backend
    tags: [mockTags[8], mockTags[9]], // javascript, typescript
    author: mockUsers[2], // Trần Huy
    status: 'published',
    views: 4520,
    likes: 98,
    commentsCount: 3,
    createdAt: '2024-05-08 09:15',
    publishedAt: '2024-05-08 09:15',
    seoTitle: 'Xây dựng RESTful API chuẩn REST với Node.js | TechBlog',
    seoDescription: 'Hướng dẫn thiết kế hệ thống RESTful API chuẩn quốc tế sử dụng Node.js, Express, và TypeScript.'
  },
  {
    id: 'TB-94810',
    title: 'Xây dựng Hệ thống Microservices Quy mô lớn với NestJS và Kafka',
    slug: 'xay-dung-he-thong-microservices-quy-mo-lon-voi-nestjs-va-kafka',
    summary: 'Xử lý hàng triệu sự kiện mỗi giây bằng cách tích hợp NestJS với Apache Kafka Message Broker không đồng bộ.',
    content: `
## Giới thiệu về Event-Driven Architecture

Event-Driven Architecture (EDA) không còn là một khái niệm mới mẻ, nhưng việc triển khai nó một cách hiệu quả với NestJS đòi hỏi một sự hiểu biết sâu sắc về cách thức hoạt động của Message Broker như Kafka. Trong bài viết này, chúng ta sẽ đi sâu vào kỹ thuật liên lạc không đồng bộ giữa các services.

### Cấu hình NestJS Microservice

Dưới đây là cách khởi tạo một Producer service đơn giản trong NestJS:

\`\`\`typescript
async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'order-consumer',
      },
    }
  });
  await app.listen();
}
\`\`\`

### So sánh hiệu năng các Message Broker

| Tính năng | Apache Kafka | RabbitMQ | Redis Pub/Sub |
| :--- | :--- | :--- | :--- |
| **Throughput** | Cực cao | Trung bình | Cao |
| **Độ trễ** | ~10ms | ~1ms | < 1ms |
| **Persistence**| Mặc định | Cấu hình được | Không |
    `,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    category: mockCategories[1], // Backend
    tags: [mockTags[9], mockTags[1]], // typescript, performance
    author: mockUsers[0], // Nguyễn Minh Quân (usr-1)
    status: 'published',
    views: 12480,
    likes: 2400,
    commentsCount: 128,
    createdAt: '2024-10-12 08:30',
    publishedAt: '2024-10-12 08:30',
    seoTitle: 'Xây dựng Hệ thống Microservices NestJS và Kafka | TechBlog',
    seoDescription: 'Hướng dẫn chuyên sâu kiến trúc Event-Driven Microservices với NestJS và Kafka Broker.'
  },
  {
    id: 'TB-94801',
    title: 'Tối ưu hóa Performance cho Node.js API với Redis Caching',
    slug: 'toi-uu-hoa-performance-cho-nodejs-api-voi-redis-caching',
    summary: 'Tìm hiểu cách sử dụng bộ nhớ đệm Redis để giảm tải cho DB và tăng tốc API phản hồi dưới 50ms.',
    content: `
## Caching là gì?

Caching là cơ chế lưu trữ bản sao dữ liệu tại vùng nhớ tạm thời (RAM) có tốc độ truy xuất cực nhanh. Thay vì truy vấn trực tiếp vào Database (ổ cứng) cho mỗi request, API sẽ đọc dữ liệu từ cache.

### Sử dụng Redis với Node.js

\`\`\`javascript
const redis = require('redis');
const client = redis.createClient();

async function getPost(req, res) {
  const { id } = req.params;
  const cachedPost = await client.get(\`post:\${id}\`);
  if (cachedPost) {
    return res.json(JSON.parse(cachedPost));
  }
  const post = await Database.find(id);
  await client.setEx(\`post:\${id}\`, 3600, JSON.stringify(post));
  res.json(post);
}
\`\`\`
    `,
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800',
    category: mockCategories[1], // Backend
    tags: [mockTags[8], mockTags[1]], // javascript, performance
    author: mockUsers[2], // Trần Huy
    status: 'draft',
    views: 0,
    likes: 0,
    commentsCount: 0,
    createdAt: '2024-04-11 09:15',
    publishedAt: undefined,
    seoTitle: 'Tối ưu Node.js API với Redis Caching | TechBlog',
    seoDescription: 'Cải thiện tốc độ tải trang và chịu tải hệ thống với Redis Cache cho Express.js Server.'
  }
];
