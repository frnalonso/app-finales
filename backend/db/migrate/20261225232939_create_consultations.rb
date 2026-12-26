class CreateConsultations < ActiveRecord::Migration[8.1]
  def change
    create_table :consultations do |t|
      t.references :subject, null: false, foreign_key: true

      t.datetime :starts_at, null: false
      t.string :location

      t.timestamps
    end

    add_index :consultations, :starts_at
  end
end