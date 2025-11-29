import {{ test, expect }} from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:8000';

test.describe('todo_api_1764407119 API', () => {{
  test('GET / returns welcome message', async ({{ request }}) => {{
    const response = await request.get(`${{BASE_URL}}/`);
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.message).toBeTruthy();
  }});

  test('GET /health returns healthy status', async ({{ request }}) => {{
    const response = await request.get(`${{BASE_URL}}/health`);
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.status).toBe('healthy');
  }});

  test('GET /docs returns API documentation', async ({{ request }}) => {{
    const response = await request.get(`${{BASE_URL}}/docs`);
    expect(response.ok()).toBeTruthy();
  }});
}});
