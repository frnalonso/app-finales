class Subject < ApplicationRecord
  belongs_to :career

  has_many :units, -> { order(:number) }, dependent: :destroy
  has_many :consultations, dependent: :destroy

  enum :condition, {
    regular: 0,
    libre: 1
  }, validate: true

  validates :name, presence: true

  validates :color,
            presence: true,
            format: { with: /\A#[0-9a-fA-F]{6}\z/ }

  validates :regular_until,
            presence: true,
            if: :regular?

  scope :pending, -> { where(approved: false) }

  scope :passed, -> { where(approved: true) }

  scope :upcoming, -> {
    pending.where("exam_at >= ?", Time.current)
           .order(:exam_at)
  }

  def days_left
    return nil if exam_at.nil?

    (exam_at.to_date - Date.current).to_i
  end

  def progress
    total = units.count

    return 0 if total.zero?

    closed = units.where.not(closed_at: nil).count

    (closed * 100.0 / total).round
  end

  def approve
  career.with_lock do
    reload

    if approved?
      true
    elsif career.approved_count >= career.total_subjects
      errors.add(
        :base,
        "Ya alcanzaste el total de materias de la carrera"
      )

      false
    else
      update(approved: true)
    end
  end
end

end