FROM python:3.10-slim

# Create non-root user (HF requirement)
RUN useradd -m -u 1000 user
USER user

WORKDIR /app

ENV PATH="/home/user/.local/bin:$PATH"
ENV PORT=7860

# Copy requirements first (better caching)
COPY --chown=user requirements.txt .

RUN pip install --no-cache-dir --upgrade pip \
 && pip install --no-cache-dir -r requirements.txt

# Copy everything including data/
COPY --chown=user . /app

EXPOSE 7860

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]
