class Consultation < ApplicationRecord
  belongs_to :subject

  validates :starts_at, presence: true

  scope :upcoming, -> {
    where("starts_at >= ?", Time.current)
      .order(:starts_at)
  }

  scope :past, -> {
    where("starts_at < ?", Time.current)
      .order(starts_at: :desc)
  }
end