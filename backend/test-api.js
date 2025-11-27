/**
 * API Testing Script
 * Run with: node test-api.js
 * Make sure backend server is running on localhost:5000
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5002/api';
let token = '';
let projectId = '';
let blogPostId = '';

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

const log = {
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  test: (msg) => console.log(`${colors.cyan}→${colors.reset} ${msg}`),
  section: (msg) => console.log(`\n${colors.yellow}${'='.repeat(50)}${colors.reset}\n${msg}\n${colors.yellow}${'='.repeat(50)}${colors.reset}`),
};

// Test 1: Register User
async function testRegister() {
  log.test('测试用户注册...');
  try {
    const timestamp = Date.now();
    const response = await axios.post(`${BASE_URL}/users/register`, {
      username: `testuser${timestamp}`,
      email: `test${timestamp}@example.com`,
      password: 'password123',
    });

    if (response.status === 201 && response.data.data.token) {
      token = response.data.data.token;
      log.success(`注册成功！Token: ${token.substring(0, 20)}...`);
      return true;
    }
  } catch (error) {
    log.error(`注册失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 2: Login User
async function testLogin() {
  log.test('测试用户登录...');
  try {
    const response = await axios.post(`${BASE_URL}/users/login`, {
      email: 'test@example.com',
      password: 'password123',
    });

    if (response.status === 200 && response.data.data.token) {
      token = response.data.data.token;
      log.success(`登录成功！Token: ${token.substring(0, 20)}...`);
      return true;
    }
  } catch (error) {
    log.info('登录失败（可能用户不存在，这是正常的）');
    return false;
  }
}

// Test 3: Get Current User
async function testGetMe() {
  log.test('测试获取当前用户信息...');
  try {
    const response = await axios.get(`${BASE_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.status === 200) {
      log.success(`获取用户信息成功：${response.data.data.username}`);
      return true;
    }
  } catch (error) {
    log.error(`获取用户信息失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 4: Create Project
async function testCreateProject() {
  log.test('测试创建项目...');
  try {
    const response = await axios.post(
      `${BASE_URL}/projects`,
      {
        title: '全栈电商平台',
        description: '使用MERN技术栈构建的完整电商解决方案',
        imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
        repoUrl: 'https://github.com/username/ecommerce',
        liveUrl: 'https://ecommerce-demo.vercel.app',
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.status === 201) {
      projectId = response.data.data._id;
      log.success(`项目创建成功！ID: ${projectId}`);
      return true;
    }
  } catch (error) {
    log.error(`创建项目失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 5: Get All Projects
async function testGetProjects() {
  log.test('测试获取所有项目...');
  try {
    const response = await axios.get(`${BASE_URL}/projects`);

    if (response.status === 200) {
      log.success(`获取项目列表成功！共 ${response.data.count} 个项目`);
      return true;
    }
  } catch (error) {
    log.error(`获取项目列表失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 6: Update Project
async function testUpdateProject() {
  if (!projectId) {
    log.info('跳过更新项目测试（没有项目ID）');
    return false;
  }

  log.test('测试更新项目...');
  try {
    const response = await axios.put(
      `${BASE_URL}/projects/${projectId}`,
      {
        title: '全栈电商平台 - 已更新',
        description: '增加了支付功能',
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.status === 200) {
      log.success('项目更新成功！');
      return true;
    }
  } catch (error) {
    log.error(`更新项目失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 7: Create Blog Post
async function testCreateBlogPost() {
  log.test('测试创建博客文章...');
  try {
    const response = await axios.post(
      `${BASE_URL}/blog`,
      {
        title: 'React Hooks完全指南',
        content: `React Hooks彻底改变了我们编写React组件的方式。

useState是最基础的hook，它让函数组件也能拥有状态管理能力。

useEffect是另一个强大的hook，它取代了生命周期方法。

掌握这些hooks，你就能写出更干净、更易维护的React代码。`,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.status === 201) {
      blogPostId = response.data.data._id;
      log.success(`博客文章创建成功！ID: ${blogPostId}`);
      return true;
    }
  } catch (error) {
    log.error(`创建博客文章失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 8: Get All Blog Posts
async function testGetBlogPosts() {
  log.test('测试获取所有博客文章...');
  try {
    const response = await axios.get(`${BASE_URL}/blog`);

    if (response.status === 200) {
      log.success(`获取博客列表成功！共 ${response.data.count} 篇文章`);
      return true;
    }
  } catch (error) {
    log.error(`获取博客列表失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 9: Create Comment
async function testCreateComment() {
  if (!blogPostId) {
    log.info('跳过创建评论测试（没有博客ID）');
    return false;
  }

  log.test('测试创建评论...');
  try {
    const response = await axios.post(
      `${BASE_URL}/blog/${blogPostId}/comments`,
      {
        body: '非常有帮助的文章！感谢分享。',
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.status === 201) {
      log.success('评论创建成功！');
      return true;
    }
  } catch (error) {
    log.error(`创建评论失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 10: Submit Contact Message
async function testContactMessage() {
  log.test('测试提交联系消息...');
  try {
    const response = await axios.post(`${BASE_URL}/contact`, {
      name: '张三',
      email: 'zhangsan@example.com',
      message: '您好，我对您的项目很感兴趣，希望能进一步沟通。',
    });

    if (response.status === 201) {
      log.success('联系消息提交成功！');
      return true;
    }
  } catch (error) {
    log.error(`提交联系消息失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Run all tests
async function runAllTests() {
  console.log('\n');
  log.section('🚀 开始API测试');

  const results = {
    passed: 0,
    failed: 0,
  };

  // Authentication Tests
  log.section('📝 认证测试');
  if (await testRegister()) results.passed++;
  else results.failed++;

  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testGetMe()) results.passed++;
  else results.failed++;

  // Projects Tests
  log.section('💼 项目测试');
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testCreateProject()) results.passed++;
  else results.failed++;

  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testGetProjects()) results.passed++;
  else results.failed++;

  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testUpdateProject()) results.passed++;
  else results.failed++;

  // Blog Tests
  log.section('📰 博客测试');
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testCreateBlogPost()) results.passed++;
  else results.failed++;

  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testGetBlogPosts()) results.passed++;
  else results.failed++;

  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testCreateComment()) results.passed++;
  else results.failed++;

  // Contact Tests
  log.section('✉️ 联系表单测试');
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (await testContactMessage()) results.passed++;
  else results.failed++;

  // Summary
  log.section('📊 测试总结');
  console.log(`${colors.green}通过: ${results.passed}${colors.reset}`);
  console.log(`${colors.red}失败: ${results.failed}${colors.reset}`);
  console.log(`${colors.cyan}总计: ${results.passed + results.failed}${colors.reset}`);

  if (results.failed === 0) {
    console.log(`\n${colors.green}🎉 所有测试通过！${colors.reset}\n`);
  } else {
    console.log(`\n${colors.yellow}⚠️  有些测试失败，请检查后端服务器${colors.reset}\n`);
  }
}

// Check if server is running
async function checkServer() {
  try {
    await axios.get('http://localhost:5002');
    log.success('后端服务器正在运行');
    return true;
  } catch (error) {
    log.error('无法连接到后端服务器！');
    log.info('请确保后端服务器正在运行：');
    log.info('  cd backend');
    log.info('  npm run dev');
    return false;
  }
}

// Main execution
(async () => {
  if (await checkServer()) {
    await runAllTests();
  }
})();
