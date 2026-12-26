class UnitItem < ApplicationRecord
  belongs_to :unit

  enum :kind, {
    tema: 0,
    cierre: 1
  }, validate: true

  validates :text, presence: true

  validates :position,
            numericality: {
              only_integer: true,
              greater_than_or_equal_to: 0
            }

  validates :done, inclusion: { in: [true, false] }

  after_save :reopen_unit, unless: :done?

  after_destroy :reopen_empty_unit,
                unless: :destroyed_by_association

  private

  def reopen_unit
    unit.with_lock do
      unit.update!(closed_at: nil) if unit.closed?
    end
  end

  def reopen_empty_unit
    unit.with_lock do
      if unit.closed? && !unit.unit_items.exists?
        unit.update!(closed_at: nil)
      end
    end
  end
end