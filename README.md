# Hello World — React + Node.js

Two-part app: an Express API that returns `{ message: "Hello, World!" }`, and a React (Vite) frontend that fetches and displays it. In production the Express server also serves the built React app, so it's a single deployable on port 4000.

## Local dev

In two terminals:

```bash
# terminal 1
cd server && npm install && npm run dev
# → http://localhost:4000/api/hello

# terminal 2
cd client && npm install && npm run dev
# → http://localhost:5173 (proxies /api to the server)
```

## Deploy via Jenkins (same host, pm2)

The `Jenkinsfile` checks the repo out, builds the client, installs server deps, then `rsync`s the artifact into `~/apps/hello-world` and (re)starts it under `pm2`.

### One-time host setup (on the Jenkins EC2 box, as the `jenkins` user)

```bash
# Node 20 + pm2
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs rsync
sudo npm i -g pm2

# survive reboots
sudo pm2 startup systemd -u jenkins --hp /var/lib/jenkins
```

### Jenkins job

1. Push this repo to GitHub (or any SCM Jenkins can reach).
2. New Item → **Pipeline**.
3. Pipeline → *Pipeline script from SCM* → point at the repo, script path `Jenkinsfile`.
4. Build. After it succeeds the app is live on `http://<jenkins-host>:4000`.

Open port `4000` in the EC2 security group if you want it reachable externally.
