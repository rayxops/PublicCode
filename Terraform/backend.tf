terraform {
  backend "s3" {
    bucket         = "terraform-state-example-12345"
    key            = "iam/terraform.tfstate"
    region         = "ca-central-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}
