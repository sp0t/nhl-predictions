FROM public.ecr.aws/lambda/python:3.8

# Copy requirements.txt
COPY requirements.txt ${LAMBDA_TASK_ROOT}

# Install the specified packages
RUN pip install -r requirements.txt

# Copy the entire app directory
COPY app ${LAMBDA_TASK_ROOT}/app

# Set the CMD to point to the new handler function
CMD [ "app.handler.handler" ]

