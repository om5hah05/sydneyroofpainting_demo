if (Test-Path ".\.venv\Scripts\Activate.ps1") {
  . .\.venv\Scripts\Activate.ps1
} elseif (Test-Path ".\.venv\bin\Activate.ps1") {
  . .\.venv\bin\Activate.ps1
} else {
  Write-Error "No activation script found in .venv."
}
