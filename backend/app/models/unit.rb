class Unit < ApplicationRecord
  belongs_to :subject

  has_many :unit_items,
           -> { order(:position, :id) },
           dependent: :destroy

  validates :title, presence: true

  validates :number,
            numericality: {
              only_integer: true,
              greater_than: 0
            },
            uniqueness: { scope: :subject_id }

  validate :all_items_completed, if: :closed_at?

  scope :closed, -> { where.not(closed_at: nil) }

  scope :open_units, -> { where(closed_at: nil) }

  def progress
    total = unit_items.count

    return 0 if total.zero?

    completed = unit_items.where(done: true).count

    (completed * 100.0 / total).round
  end

  def closed?
    closed_at.present?
  end

  def close
    with_lock do
      if closed?
        true
      elsif update(closed_at: Time.current)
        true
      else
        restore_attributes([:closed_at])
        false
      end
    end
  end

  private

  def all_items_completed
    if unit_items.empty?
      errors.add(:base, "La unidad debe tener al menos un ítem")
    elsif unit_items.exists?(done: false)
      errors.add(:base, "Todavía quedan ítems pendientes")
    end
  end
end