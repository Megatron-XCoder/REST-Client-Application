# Test Data for REST Client

Here are some sample endpoints you can use to test the application. These use [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free fake API for testing.

## 1. GET Request (Fetch Data)

**Method:** `GET`
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Description:** Fetches a single post.

## 2. POST Request (Create Data)

**Method:** `POST`
**URL:** `https://jsonplaceholder.typicode.com/posts`
**Headers:**

```json
{
  "Content-type": "application/json; charset=UTF-8"
}
```

**Body:**

```json
{
  "title": "foo",
  "body": "bar",
  "userId": 1
}
```

## 3. PUT Request (Update Data)

**Method:** `PUT`
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Headers:**

```json
{
  "Content-type": "application/json; charset=UTF-8"
}
```

**Body:**

```json
{
  "id": 1,
  "title": "updated title",
  "body": "updated body",
  "userId": 1
}
```

## 4. DELETE Request (Remove Data)

**Method:** `DELETE`
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Description:** Deletes a post.

## 5. 404 Not Found Request

**Method:** `GET`
**URL:** `https://jsonplaceholder.typicode.com/posts/999999`
**Description:** Returns a 404 status code (test error handling).

## 6. History Persistence Test

1. Make any of the requests above.
2. Click the **History** tab.
3. Verify the request appears there.
4. Refresh the page.
5. Verify the request is still there (persisted in database).
