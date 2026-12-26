class CreateSubjects < ActiveRecord::Migration[8.1]
  def change
    create_table :subjects do |t|
      t.references :career, null: false, foreign_key: true

      t.string :name, null: false
      t.string :color, null: false, default: "#3454D1"

      t.integer :condition, null: false, default: 0
      t.date :regular_until

      t.datetime :exam_at
      t.string :exam_location

      t.boolean :approved, null: false, default: false

      t.timestamps
    end

    add_check_constraint :subjects,
                         "condition IN (0, 1)",
                         name: "subjects_valid_condition"

    add_check_constraint :subjects,
                         "condition != 0 OR regular_until IS NOT NULL",
                         name: "subjects_regular_until_required"
  end
end