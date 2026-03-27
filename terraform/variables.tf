variable "project_name" {
  description = "Project name prefix to use across clouds"
  type        = string
  default     = "omni-cloud-platform"
}

variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "gcp_project_id" {
  type    = string
  default = "omni-cloud-platform-12345"
}

variable "gcp_region" {
  type    = string
  default = "us-central1"
}
