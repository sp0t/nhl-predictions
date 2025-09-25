## build the container
```bash
docker build --platform linux/amd64 -t luca:latest .
```

## authenticate the container
```bash
aws ecr get-login-password --profile luca | docker login --username AWS --password-stdin 767397716405.dkr.ecr.ap-southeast-1.amazonaws.com
```

## create an ECR repository (probably only need to do once)
```bash
aws ecr create-repository --repository-name betnhl --profile luca --image-scanning-configuration scanOnPush=true --image-tag-mutability MUTABLE
```

## tag the new container with the ECR repository
```bash
docker tag luca:latest 767397716405.dkr.ecr.ap-southeast-1.amazonaws.com/betnhl:latest
```

## push the container to ECR
```bash
docker push 767397716405.dkr.ecr.ap-southeast-1.amazonaws.com/betnhl:latest
```

## create a lambda function (probably only need to do once)
```bash
aws lambda create-function \
  --function-name betnhl \
  --profile luca \
  --package-type Image \
  --code ImageUri=767397716405.dkr.ecr.ap-southeast-1.amazonaws.com/betnhl:latest \
  --role arn:aws:iam::767397716405:role/amplify-login-lambda-bca3d5da
```


