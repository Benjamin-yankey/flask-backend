FROM python:3.9-slim

WORKDIR /app

# Install build dependencies for psutil and curl for health checks
RUN apt-get update && apt-get install -y gcc python3-dev curl \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY app.py .

EXPOSE 5000

CMD ["python", "app.py"]
