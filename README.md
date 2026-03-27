# Note Sharing API

This is a personal project built for learning purposes.

---

![Screenshot](preview.png)

---

* **Docker** for containerization
* **Better Auth** for authentication
* **Express** as the web framework
* **Node.js** as the runtime environment
* **Nodemon** for development hot-reloading
* **Scalar** for API documentation
* **Swagger** for API documentation templating
* **PostgreSQL** as the database
* **DBeaver** as the database GUI
* **node-pg-migrate** as the migration tool

### How to Install

---

**Start the containers:**
   ```bash
   docker-compose up -d
   ```

**Run migrations (First-time setup): Access the container shell to synchronize the authentication schema and database tables:**
   ```bash
   docker exec -it node_api sh
   npx auth migrate
   npm run migrate:up
   ```

### Docs

---

Access at http://localhost:5000/docs