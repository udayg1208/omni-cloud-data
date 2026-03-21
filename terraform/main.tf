# Simulated Multi-Cloud Provisioning

resource "aws_s3_bucket" "data_lake" {
  bucket = "${var.project_name}-aws-data-lake"
  tags = {
    Environment = "Production"
    Platform    = "MultiCloudData"
  }
}

resource "azurerm_storage_account" "data_lake" {
  name                     = "${replace(var.project_name, "-", "")}azuredatalake"
  resource_group_name      = azurerm_resource_group.rg.name
  location                 = azurerm_resource_group.rg.location
  account_tier             = "Standard"
  account_replication_type = "LRS"
}

resource "google_storage_bucket" "data_lake" {
  name          = "${var.project_name}-gcp-data-lake"
  location      = "US"
  force_destroy = true
}
