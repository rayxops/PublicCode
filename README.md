# Projet GitHub portfolio 

## CoolScript sont des script powershell de gestion et administration

## Snake-Game  
un petit jeux coder en JS avec des test unitaire. Le but est de lui mettre un pipeline Github action prochainement


# Terraform AWS IAM Basics

Mini-projet Terraform démontrant la gestion des identités et des accès (IAM) sur AWS.

## Objectifs
- Créer un IAM Role pour EC2
- Appliquer le principe du moindre privilège
- Utiliser Terraform avec un backend distant S3

## Stack
- Terraform
- AWS IAM
- S3 backend + DynamoDB lock

## Workflow
```bash
terraform init
terraform plan
terraform apply