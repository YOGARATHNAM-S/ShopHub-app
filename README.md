# 🛍️ ShopHub - Modern E-commerce Platform

[![Next.js](https://img.shields.io/badge/Next.js-14.1.0-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.1.1-green?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Redux](https://img.shields.io/badge/Redux-2.2.1-purple?style=flat-square&logo=redux)](https://redux.js.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

ShopHub is a modern, full-stack e-commerce platform built with Next.js 14, TypeScript, and MongoDB. It features a beautiful UI with Tailwind CSS, secure authentication, real-time cart updates, and a seamless shopping experience.

## ✨ Features

- 🎨 Modern and responsive UI with dark mode support
- 🔐 Secure JWT-based authentication
- 🛒 Real-time cart management with Redux
- 📱 Mobile-first design approach
- 🔍 Advanced product search and filtering
- 💳 Secure checkout process
- 📦 Multiple product categories
- 👤 User profiles and order history
- 🌙 Dark/Light theme support

## 🏗️ Architecture

ShopHub follows a modern **three-tier architecture**:

### 1. Presentation Tier (Frontend)
- **Next.js 14** with App Router for SSR/SSG
- **React 18** with TypeScript for type safety
- **Redux Toolkit** for state management
- **Tailwind CSS** + shadcn/ui for styling
- Responsive design with dark/light theme

### 2. Application Tier (Backend)
- **Next.js API Routes** for serverless functions
- **NextAuth.js** with JWT authentication
- **bcryptjs** for password hashing
- RESTful API endpoints for CRUD operations
- Input validation and error handling

### 3. Data Tier (Database)
- **MongoDB 8.1.1** NoSQL database
- **Mongoose ODM** for schema validation
- Indexed queries for performance
- User, Product, Order, and Category schemas

### Deployment Stack
- **Docker** containerization
- **Kubernetes (EKS)** orchestration with HPA
- **Jenkins** CI/CD pipeline
- **ArgoCD** GitOps deployment
- **Nginx Ingress** + **Cert-Manager** for HTTPS
- **Terraform** infrastructure as code

## 🔄 Project Flow

### User Journey
```
Browse Products → Search/Filter → Add to Cart → Checkout → Place Order → Track Order
```

### Authentication
- Registration: Form → Validate → Hash password → Create user → Generate JWT
- Login: Credentials → Verify → Generate JWT → Store session
- Protected routes validate JWT on each request

### Shopping Flow
- Product browsing with SSR for fast load
- Cart persists in Redux + MongoDB (authenticated) or localStorage (guest)
- Checkout validates cart → Creates order → Clears cart

### CI/CD Pipeline
```
Code Commit → GitHub Webhook → Jenkins Build → Docker Image → Push to Registry
→ Update K8s Manifest → ArgoCD Sync → Rolling Deployment to EKS
```

### Production Request Flow
```
User Request → DNS → LoadBalancer → Nginx Ingress → Service → Pod
→ Next.js Server → MongoDB → Response
```

## Prerequisites

> [!IMPORTANT]
> Before you begin setting up this project, make sure the following tools are installed and configured properly on your system.

## Setup & Initialization

### 1. Install Terraform

#### Linux & macOS
```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg | sudo apt-key add -
sudo apt-add-repository "deb [arch=amd64] https://apt.releases.hashicorp.com $(lsb_release -cs) main"
sudo apt-get update && sudo apt-get install terraform
```
#### Verify Installation

```bash
terraform -v
```

#### Initialize Terraform

```bash
terraform init
```

### 2. Install AWS CLI

AWS CLI (Command Line Interface) allows you to interact with AWS services directly from the command line.

```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
sudo apt install unzip
unzip awscliv2.zip
sudo ./aws/install
```

```bash
aws configure
```

This will prompt you to enter:
- **AWS Access Key ID**
- **AWS Secret Access Key**
- **Default region name**
- **Default output format**

> [!NOTE]
> Make sure the IAM user you're using has the necessary permissions. You'll need an AWS IAM Role with programmatic access enabled, along with the Access Key and Secret Key.

## Getting Started

Follow the steps below to get your infrastructure up and running using Terraform:

1. **Clone the Repository**

   First, clone this repo to your local machine:
   ```bash
   git clone https://github.com/YOGARATHNAM-S/ShopHub.git
   cd terraform
   ```

2. **Generate SSH Key Pair**

   Create a new SSH key to access your EC2 instance:

   ```bash
   ssh-keygen -f terra-key
   ```

   This will prompt you to create a new key file named `terra-key`.

3. **Private key permission**

   Change your private key permission:
   ```bash
   chmod 400 terra-key
   ```

4. **Initialize Terraform**

   Initialize the Terraform working directory to download required providers:

   ```bash
   terraform init
   ```

5. **Review the Execution Plan**

   Before applying changes, always check the execution plan:

   ```bash
   terraform plan
   ```

6. **Apply the Configuration**

   Now, apply the changes and create the infrastructure:
   ```bash
   terraform apply
   ```

   Confirm with `yes` when prompted.

7. **Access Your EC2 Instance**

   After deployment, grab the public IP of your EC2 instance from the output or AWS Console, then connect using SSH:
   ```bash
   ssh -i terra-key ubuntu@<public-ip>
   ```

8. **Update your kubeconfig**

   Wherever you want to access your EKS (whether it is your local machine or bastion server), this command will help you interact with your EKS.

   > [!CAUTION]
   > You need to configure AWS CLI first to execute this command.

   ```bash
   aws configure
   ```

   ```bash
   aws eks --region eu-west-1 update-kubeconfig --name tws-eks-cluster
   ```

9. **Check your cluster**
   ```bash
   kubectl get nodes
   ```

## Jenkins Setup Steps

> [!TIP]
> Check if Jenkins service is running:
> ```bash
> sudo systemctl status jenkins
> ```

## Jenkins Configuration

### 1. Access Jenkins

Open **http://&lt;public_IP&gt;:8080** and get initial password:

```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
sudo systemctl enable jenkins && sudo systemctl restart jenkins
```

### 2. Install Plugins

**Manage Jenkins → Plugins → Available Plugins**
- Docker Pipeline
- Pipeline View

### 3. Add Credentials

**Jenkins → Manage Jenkins → Credentials → Global → Add Credentials**

- **GitHub**: Username/Password, ID: `github-credentials`
- **DockerHub**: Username/Password, ID: `docker-hub-credentials`

### 4. Configure Shared Library

**Manage Jenkins → Configure System → Global Pipeline Libraries**
- Name: `shared`
- Default Version: `main`
- Repository URL: `https://github.com/<your-user-name>/jenkins-shared-libraries`

### 5. Create Pipeline

**New Item → Pipeline → ShopHub**
- General: Check "GitHub project", add repo URL
- Build Triggers: Check "GitHub hook trigger for GITScm polling"
- Pipeline: SCM → Git → Repository URL + Credentials (`github-credentials`) → Branch: `master` → Script Path: `Jenkinsfile`

### 6. Setup

- Fork repos and update DockerHub username in `Jenkinsfile` and `vars/update_k8s_manifest.groovy`
- Add GitHub webhook: **Settings → Webhooks** → Add Jenkins URL
- Click **Build Now** to trigger pipeline

## CD – Continuous Deployment Setup

### Prerequisites

Before configuring CD, make sure the following tools are installed:

**Installations Required:**
- kubectl
- AWS CLI

**SSH into Bastion Server:**
- Connect to your Bastion EC2 instance via SSH.

> [!NOTE]
> This is not the node where Jenkins is running. This is the intermediate EC2 (Bastion Host) used for accessing private resources like your EKS cluster.

### 1. Configure AWS CLI on Bastion Server

Run the AWS configure command:

```bash
aws configure
```

Add your Access Key and Secret Key when prompted.

### 2. Update Kubeconfig for EKS

Run the following important command:
```bash
aws eks update-kubeconfig --region eu-west-1 --name tws-eks-cluster
```

This command:
- Maps your EKS cluster with your Bastion server
- Helps to communicate with EKS components

### 3. Argo CD Setup

**Create a Namespace for Argo CD:**
```bash
kubectl create namespace argocd
```

**Install Argo CD using Manifest:**

```bash
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
```

**Watch Pod Creation:**

```bash
watch kubectl get pods -n argocd
```

This helps monitor when all Argo CD pods are up and running.

**Check Argo CD Services:**

```bash
kubectl get svc -n argocd
```

**Change Argo CD Server Service to NodePort:**
```bash
kubectl patch svc argocd-server -n argocd -p '{"spec": {"type": "NodePort"}}'
```

### 4. Access Argo CD GUI

**Check Argo CD Server Port (again, post NodePort change):**
```bash
kubectl get svc -n argocd
```

**Port Forward to Access Argo CD in Browser:**

Forward Argo CD service to access the GUI:
```bash
kubectl port-forward svc/argocd-server -n argocd <your-port>:443 --address=0.0.0.0 &
```

Replace `<your-port>` with a local port of your choice (e.g., 8080).

Now, open `https://<bastion-ip>:<your-port>` in your browser.

**Get the Argo CD Admin Password:**
```bash
kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d; echo
```

**Log in to the Argo CD GUI:**
- Username: `admin`
- Password: (Use the decoded password from the previous command)

**Update Your Password:**
- On the left panel of Argo CD GUI, click on "User Info"
- Select "Update Password" and change it

### **Deploy Your Application in Argo CD GUI**<br/>

> 1. On the Argo CD homepage, click on the “New App” button.<br/>

> 2. Fill in the following details:<br/>
>  -  **Application Name:**
> `Enter your desired app name`
>  -  **Project Name:**
> Select `default` from the dropdown.
>    * **Sync Policy:**
> Choose `Automatic`.

> 3. In the `Source` section:
> - **Repo URL:**
> Add the Git repository URL that contains your Kubernetes manifests.
> - **Path:** 
 `Kubernetes` (or the actual path inside the repo where your manifests reside)

> 4. In the “Destination” section:
>  -  **Cluster URL:**
 https://kubernetes.default.svc (usually shown as "default")
>  -    **Namespace:**
 tws-e-commerce-app (or your desired namespace)

> 5. Click on “Create”.

## Nginx Ingress Controller

```bash
kubectl create namespace ingress-nginx
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm repo update
helm install nginx-ingress ingress-nginx/ingress-nginx --namespace ingress-nginx --set controller.service.type=LoadBalancer
kubectl get svc -n ingress-nginx

# Cert-Manager
helm repo add jetstack https://charts.jetstack.io
helm repo update
helm install cert-manager jetstack/cert-manager --namespace cert-manager --create-namespace --version v1.12.0 --set installCRDs=true
kubectl get pods -n cert-manager

# Get DNS name and create CNAME record in GoDaddy
kubectl get svc nginx-ingress-ingress-nginx-controller -n ingress-nginx -o jsonpath='{.status.loadBalancer.ingress[0].hostname}'
```

## Enable HTTPS

Update `04-configmap.yaml` and `10-ingress.yaml` with HTTPS URLs and cert-manager annotations, then:

```bash
kubectl apply -f 00-cluster-issuer.yaml
kubectl apply -f 04-configmap.yaml
kubectl apply -f 10-ingress.yaml

# Check certificate status
kubectl get certificate -n shophub
kubectl describe certificate shophub-tls -n shophub
```

## Congratulations!

![ShopHub Website Screenshot](./public/Deployed.png)

Your ShopHub project is now successfully deployed and running!
