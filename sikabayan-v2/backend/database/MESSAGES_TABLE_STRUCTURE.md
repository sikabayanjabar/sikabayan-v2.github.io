# Messages Table Structure

## Table: `messages`

Tabel ini menyimpan semua pesan yang dikirim melalui form kontak di homepage.

### Columns:

| Column     | Type            | Constraints                         | Description                    |
| ---------- | --------------- | ----------------------------------- | ------------------------------ |
| id         | bigint unsigned | PRIMARY KEY, AUTO_INCREMENT         | ID unik pesan                  |
| name       | varchar(255)    | NOT NULL                            | Nama lengkap pengirim          |
| phone      | varchar(20)     | NOT NULL                            | Nomor telepon pengirim         |
| email      | varchar(255)    | NOT NULL                            | Email pengirim                 |
| message    | text            | NOT NULL                            | Isi pesan                      |
| sent_at    | timestamp       | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Tanggal dan jam pesan dikirim  |
| created_at | timestamp       | NULL                                | Timestamp saat record dibuat   |
| updated_at | timestamp       | NULL                                | Timestamp saat record diupdate |

### API Endpoints:

#### 1. Store Message (POST)

**Endpoint:** `POST /api/messages`

**Request Body:**

```json
{
    "name": "John Doe",
    "phone": "08123456789",
    "email": "john@example.com",
    "message": "Pesan saya..."
}
```

**Response Success (201):**

```json
{
    "success": true,
    "message": "Pesan berhasil dikirim!",
    "data": {
        "id": 1,
        "sent_at": "2025-11-09 14:58:51"
    }
}
```

**Response Error (422):**

```json
{
    "success": false,
    "message": "Validation error",
    "errors": {
        "email": ["The email field is required."]
    }
}
```

#### 2. Get All Messages (GET)

**Endpoint:** `GET /api/messages`

**Response Success (200):**

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "John Doe",
            "phone": "08123456789",
            "email": "john@example.com",
            "message": "Pesan saya...",
            "sent_at": "2025-11-09 14:58:51",
            "created_at": "2025-11-09 14:58:51",
            "updated_at": "2025-11-09 14:58:51"
        }
    ]
}
```

### Migration File:

`database/migrations/2025_11_09_145851_create_messages_table.php`

### Controller:

`app/Http/Controllers/MessageController.php`

### Usage in Frontend:

Form kontak di HomePage akan mengirim data ke endpoint `/api/messages` menggunakan POST request.
Data akan otomatis tersimpan dengan timestamp saat ini.
