class CreateCareers < ActiveRecord::Migration[8.1]
  def change
    create_table :careers do |t|
      t.string :name, null: false
      t.integer :total_subjects, null: false
      t.integer :approved_before, null: false, default: 0

      t.timestamps
    end

    add_check_constraint :careers,
                         "total_subjects > 0",
                         name: "careers_total_subjects_positive"

    add_check_constraint :careers,
                         "approved_before >= 0",
                         name: "careers_approved_before_non_negative"

    add_check_constraint :careers,
                         "approved_before <= total_subjects",
                         name: "careers_approved_before_valid"

    add_index :careers,
              "(1)",
              unique: true,
              name: "index_careers_single_record"
  end
end