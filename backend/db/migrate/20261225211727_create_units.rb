class CreateUnits < ActiveRecord::Migration[8.1]
  def change
    create_table :units do |t|
      t.references :subject, null: false, foreign_key: true

      t.integer :number, null: false
      t.string :title, null: false
      t.datetime :closed_at

      t.timestamps
    end

    add_index :units,
              [:subject_id, :number],
              unique: true

    add_check_constraint :units,
                         "number > 0",
                         name: "units_number_positive"
  end
end