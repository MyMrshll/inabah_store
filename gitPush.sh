#!/bin/bash

# Cek apakah ada perubahan
if [[ -n $(git status -s) ]]; then
  echo "Masukkan pesan commit:"
  read message

  # Tambahkan semua perubahan
  git add .

  # Commit dengan pesan dari input
  git commit -m "$message"

  # Push ke branch saat ini
  git push origin $(git branch --show-current)

  echo "✅ Perubahan berhasil di-push!"
else
  echo "🚫 Tidak ada perubahan untuk di-commit."
fi
