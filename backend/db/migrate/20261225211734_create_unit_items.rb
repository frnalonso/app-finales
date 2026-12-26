class CreateUnitItems < ActiveRecord::Migration[8.1]
  def change
    create_table :unit_items do |t|
      t.references :unit, null: false, foreign_key: true

      t.string :text, null: false
      t.integer :kind, null: false, default: 0
      t.boolean :done, null: false, default: false
      t.integer :position, null: false, default: 0

      t.timestamps
    end

    add_check_constraint :unit_items,
                         "kind IN (0, 1)",
                         name: "unit_items_valid_kind"

    add_check_constraint :unit_items,
                         "position >= 0",
                         name: "unit_items_position_non_negative"
  end
end